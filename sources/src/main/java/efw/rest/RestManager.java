/**** efw4.X Copyright 2025 efwGrp ****/
package efw.rest;

import java.io.BufferedReader;
import java.io.IOException;
import java.io.InputStreamReader;
import java.io.OutputStream;
import java.net.HttpURLConnection;
import java.net.URI;
import java.net.URL;
import java.util.Map;

import efw.framework;
import efw.properties.PropertiesManager;

/**
 * RESTサービスを管理するクラス。
 * @author lndljack
 */
public final class RestManager {
	/**
	 * ダミーコンストラクタ
	 */
	public RestManager(){super();}
	
    /**
     * restサービスにアクセス。
     * @param strUrl アクセスURL。
     * @param strMethod アクセス方法(POST/PUT/DELETE/GET)
     * @param params パラメータ。
     * @param heads ヘッダ情報。
     * @return restサービスの戻り値。
     * @throws IOException 通信エラー。
     */
    public static String visit(String strUrl, String strMethod, String params, Map<String, String> heads) throws IOException{
        HttpURLConnection httpConnection = null;
        try {
            URL restServiceURL = URI.create(strUrl).toURL();

            // Restサービスを接続する
            httpConnection = (HttpURLConnection) restServiceURL.openConnection();
            
            // 【追加】タイムアウトを設定する（ミリ秒指定）
            httpConnection.setConnectTimeout(
        		PropertiesManager.getIntProperty(
    				PropertiesManager.REST_CONNECT_TIMEOUT, 
    				60000)); // 接続タイムアウト60秒
            httpConnection.setReadTimeout(
            		PropertiesManager.getIntProperty(
    				PropertiesManager.REST_READ_TIMEOUT,
    				60000)); // 読み込みタイムアウト60秒

            // アクセスタイプを設定する
            httpConnection.setRequestMethod(strMethod.toUpperCase());
            if ("POST".equalsIgnoreCase(strMethod) || "PUT".equalsIgnoreCase(strMethod)) {
	            // エンコード形式
	            httpConnection.setRequestProperty("Content-Type", framework.CONTENT_TYPE);
            }
            
            if (heads!=null) {
            	for (Map.Entry<String, String> entry : heads.entrySet()) {
                	httpConnection.setRequestProperty(entry.getKey(),entry.getValue());            	
            	}
            }

            if ("POST".equalsIgnoreCase(strMethod) || "PUT".equalsIgnoreCase(strMethod)) {
                httpConnection.setDoOutput(true);
                // パラメータを設定する
                try(OutputStream outputStream = httpConnection.getOutputStream()){
                    outputStream.write(params.getBytes(framework.SYSTEM_CHAR_SET));
                    outputStream.flush();
                }
            }

            // Restサービスをアクセスする戻りコードを取得する
            int status = httpConnection.getResponseCode();
            // アクセスする戻りコードを設定する
            framework.setRestStatus(status);

            // レスポンス内容
            try (BufferedReader responseBuffer = new BufferedReader(new InputStreamReader(httpConnection.getInputStream(),framework.SYSTEM_CHAR_SET))){
                String strLine;
                StringBuffer reserveVal = new StringBuffer();
				while ((strLine = responseBuffer.readLine()) != null) {
				    if (strLine != null && !strLine.isEmpty()) {
				        reserveVal.append(strLine);
				    }
				}
                return reserveVal.toString();
			} catch (IOException e) {
				try (BufferedReader errBuffer = new BufferedReader(new InputStreamReader(httpConnection.getErrorStream(),framework.SYSTEM_CHAR_SET))){
	                String strLine;
	                StringBuffer reserveVal = new StringBuffer();
					while ((strLine = errBuffer.readLine()) != null) {
					    if (strLine != null && !strLine.isEmpty()) {
					        reserveVal.append(strLine);
					    }
					}
					throw new IOException(reserveVal.toString());
				}
			}
        } finally {
            if (httpConnection != null) {
                httpConnection.disconnect();
            }
        }
    }
    /**
     * restステータスコードを取得する。
     * @return restステータスコード。
     */
    public static Integer getStatus() {
    	return framework.getRestStatus();
    }
}

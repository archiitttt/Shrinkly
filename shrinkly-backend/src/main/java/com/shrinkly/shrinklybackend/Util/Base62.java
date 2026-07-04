package com.shrinkly.shrinklybackend.Util;

public class Base62 {

    private static final String CHARS =
            "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";

    public static String encode(long value) {

        if (value == 0)
            return "0";

        StringBuilder sb = new StringBuilder();

        while (value > 0) {
            sb.append(CHARS.charAt((int)(value % 62)));
            value /= 62;
        }

        return sb.reverse().toString();
    }

    public static long decode(String str) {

        long result = 0;

        for (char c : str.toCharArray()) {
            result = result * 62 + CHARS.indexOf(c);
        }

        return result;
    }
}

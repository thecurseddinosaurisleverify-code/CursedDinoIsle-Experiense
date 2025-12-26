<?php
$data=file_get_contents('php://input');
$log=date('Y-m-d H:i:s')." | ".$_SERVER['REMOTE_ADDR']." | ".$_SERVER['HTTP_USER_AGENT']." | ".$data."\n";
file_put_contents('logs.txt',$log,FILE_APPEND);
echo '{"status":"ok"}';
?>

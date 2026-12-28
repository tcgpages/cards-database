import { Card } from "../../../interfaces"
import Set from "../S5a"

const card: Card = {
	set: Set,

	name: {
		ja: "セイボリー",
		'zh-tw': "賽寶利",
		th: "เซเวอรี"
	},

	illustrator: "Ken Sugimori",
	category: "Trainer",

	effect: {
		ja: "自分の山札を3枚引く。その後、相手は相手自身のベンチポケモンが3匹になるまで、ポケモンをトラッシュする。",
		'zh-tw': "從自己的牌庫抽出3張卡。然後，對手將寶可夢丟棄直到對手自己的備戰寶可夢變為3隻為止。",
		th: "จั่วการ์ด 3 ใบจากสำรับการ์ดฝ่ายเรา หลังจากนั้น ให้ฝ่ายตรงข้ามทิ้งโปเกมอนที่ตำแหน่งทิ้งการ์ด จนกว่าโปเกมอนบนเบนช์ฝ่ายตรงข้ามเองเหลือ 3 ตัว"
	},

	trainerType: "Supporter",
	regulationMark: "E",
	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 570433 },
			languages: ["ja"],
		},
	],
	rarity: "Uncommon"
}

export default card
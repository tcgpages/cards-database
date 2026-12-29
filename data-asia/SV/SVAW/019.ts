import { Card } from "../../../interfaces"
import Set from "../SVAW"

const card: Card = {
	set: Set,

	name: {
		ja: "げんきのハチマキ",
		'zh-tw': "活力頭帶",
		th: "ผ้าคาดหัวแห่งความแข็งแกร่ง",
		id: "Ikat Kepala Semangat"
	},

	illustrator: "Studio Bora Inc.",
	category: "Trainer",

	effect: {
		ja: "このカードをつけているポケモンが使うワザの、相手のバトルポケモンへのダメージは「+10」される。",
		'zh-tw': "附有這張卡的寶可夢使用的招式，對對手的戰鬥寶可夢造成的傷害「+10」點。",
		th: "แดเมจของท่าต่อสู้ที่โปเกมอนที่ติดการ์ดนี้อยู่ ใช้ทำกับโปเกมอนบนตำแหน่งต่อสู้ฝ่ายตรงข้ามจะถูก [+10]",
		id: "Kerusakan akibat serangan yang digunakan oleh Pokémon yang mengenakan kartu ini kepada Pokémon Bertarung lawan bertambah sejumlah 10."
	},

	trainerType: "Tool",
	regulationMark: "G",
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 692962,
				tcgplayer: 591239,
			},
			languages: ["ja"],
		},
	],
	rarity: "None"
}

export default card
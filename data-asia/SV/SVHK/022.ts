import { Card } from "../../../interfaces"
import Set, { localized as localSets } from "../SVHK"

const card: Card = {
	set: Set,
	rarity: "None",

	name: {
		'zh-tw': "老大的指令",
		th: "คำสั่งของบอส",
		id: "Perintah Bos (Ghetsis)"
	},

	illustrator: "NC Empire",
	category: "Trainer",

	effect: {
		'zh-tw': "選擇1隻對手的備戰寶可夢，與戰鬥寶可夢互換。",
		th: "เลือกโปเกมอนบนเบนช์ฝ่ายตรงข้าม 1 ตัว สลับกับโปเกมอนบนตำแหน่งต่อสู้",
		id: "Pilih 1 Pokémon Cadangan lawan, lalu tukar dengan Pokémon Bertarung."
	},

	trainerType: "Supporter",
	regulationMark: "G"
}

const ja: Card = {
	set: localSets.ja,
	name: { ja: "ガッツのつるはし" },
	illustrator: "Eske Yoshinob",
	category: "Trainer",
	trainerType: "Item",

	effect: { ja: "自分の山札を上から1枚オモテにして、そのカードが闘エネルギーなら、自分のベンチポケモンにつける。闘エネルギーでないなら、相手に見せて、手札に加える。" },

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 752273,
				tcgplayer: 588717,
			},
		},
	],
	regulationMark: "F",
	rarity: "None",
}

export const localized = { ja }
export default card
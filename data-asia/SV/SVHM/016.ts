import { Card } from "../../../interfaces"
import Set, { localized as localSets } from "../SVHM"

const card: Card = {
	set: Set,
	rarity: "None",

	name: {
		'zh-tw': "驅勁能量 未來",
		th: "บูสต์เอนเนอร์จี้ อนาคต",
		id: "Pemacu Energi Futur"
	},

	illustrator: "5ban Graphics",
	category: "Trainer",

	effect: {
		'zh-tw': "附有這張卡的「未來」寶可夢【撤退】所需的能量全部消除，那隻寶可夢使用的招式，對對手的戰鬥寶可夢造成的傷害「+20」點。",
		th: "โปเกมอน [อนาคต] ที่ติดการ์ดนี้อยู่ พลังงานสำหรับ[หนี]ทั้งหมดจะหายไป แดเมจของท่าต่อสู้ที่โปเกมอนนั้น ใช้ทำกับโปเกมอนบนตำแหน่งต่อสู้ฝ่ายตรงข้ามจะถูก [+20]",
		id: "Pokémon Futur yang mengenakan kartu ini menjadi tidak membutuhkan Energi untuk Mundur dan kerusakan akibat serangan yang digunakan oleh Pokémon tersebut kepada Pokémon Bertarung lawan bertambah sejumlah 20."
	},

	trainerType: "Tool",
	regulationMark: "G"
}

const ja: Card = {
	set: localSets.ja,
	name: { ja: "ビーダル" },
	illustrator: "OKACHEKE",
	category: "Pokemon",
	hp: 120,
	types: ["Colorless"],

	description: { ja: "川を 木の幹や 泥の ダムで  せき止めて 住処を 作る。  働き者として 知られている。" },
	stage: "Stage1",
	evolveFrom: { ja: "ビッパ" },

	abilities: [
		{
			type: "Ability",
			name: { ja: "はたらくまえば" },
			effect: { ja: "自分の番に1回使える。自分の手札が5枚になるように、山札を引く。" },
		},
	],

	attacks: [
		{
			name: { ja: "テールスマッシュ" },
			damage: 100,
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "コインを1回投げウラなら、このワザは失敗。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 752334,
				tcgplayer: 588765,
			},
		},
	],
	regulationMark: "F",
	rarity: "None",
	dexId: [400],
}

export const localized = { ja }
export default card
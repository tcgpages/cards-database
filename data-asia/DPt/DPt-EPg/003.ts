import { Card } from "../../../interfaces"
import Set from "../DPt-EPg"

const card: Card = {
	set: Set,
	name: { ja: "ドダイトス" },
	illustrator: "Kagemaru Himeno",
	category: "Pokemon",
	hp: 140,
	types: ["Grass"],

	description: { ja: "ドダイトスの せなかで うまれて ドダイトスの せなかで いっしょうを まっとうする ポケモンも いる。" },
	stage: "Stage2",
	evolveFrom: { ja: "ハヤシガメ" },
	level: 48,

	attacks: [
		{
			name: { ja: "グリーンブラスト" },
			damage: "40+",
			cost: ["Grass", "Colorless", "Colorless"],
			effect: { ja: "自分の場の草エネルギーの合計×10ダメージを追加。" },
		},
		{
			name: { ja: "アロマスリープ" },
			damage: 80,
			cost: ["Grass", "Grass", "Colorless", "Colorless"],
			effect: { ja: "相手をねむりにする。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "+30" }],
	resistances: [],

	retreat: 4,

	variants: [
		{
			type: "holo",
			thirdParty: { cardmarket: 678500 },
		},
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 678500,
				tcgplayer: 609044,
			},
		},
	],
	rarity: "None",
	dexId: [389],
}

export default card

import { Card } from "../../../interfaces"
import Set from "../ADV5"

const card: Card = {
	set: Set,
	name: { ja: "プクリンex" },
	illustrator: "Ryo Ueda",
	category: "Pokemon",
	hp: 100,
	types: ["Colorless"],
	stage: "Stage1",
	evolveFrom: { ja: "プリン" },
	suffix: "ex",

	attacks: [
		{
			name: { ja: "スリーピーソング" },
			damage: 30,
			cost: ["Colorless", "Colorless"],
			effect: { ja: "相手のバトルポケモン全員を、それぞれねむりにする。" },
		},
		{
			name: { ja: "ともだちのわ" },
			damage: "30+",
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "自分のベンチポケモンの数×10ダメージを追加する。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 784069,
				tcgplayer: 612537,
			},
		},
		{
			type: "holo",
			subtype: "unlimited",
			thirdParty: {
				cardmarket: 784069,
				tcgplayer: 612537,
			},
		},
	],
	rarity: "Ultra Rare",
	dexId: [40],
}

export default card

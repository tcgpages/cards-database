import { Card } from "../../../interfaces"
import Set from "../ADV4"

const card: Card = {
	set: Set,
	name: { ja: "マグマ団のヘルガー" },
	illustrator: "Ken Ikuji",
	category: "Pokemon",
	hp: 70,
	types: ["Fire", "Darkness"],
	stage: "Stage1",
	evolveFrom: { ja: "マグマ団のデルビル" },

	attacks: [
		{
			name: { ja: "あぶりやき" },
			damage: "30+",
			cost: ["Fire", "Colorless"],
			effect: { ja: "相手がやけどなら、20ダメージを追加する。" },
		},
		{
			name: { ja: "マグマふんしゅつ" },
			damage: "30×",
			cost: ["Fire", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 784222,
				tcgplayer: 612838,
			},
		},
		{
			type: "holo",
			subtype: "unlimited",
			thirdParty: {
				cardmarket: 784222,
				tcgplayer: 612838,
			},
		},
	],
	rarity: "Holo Rare",
	dexId: [229],
}

export default card

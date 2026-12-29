import { Card } from "../../../interfaces"
import Set from "../DPt-EPg"

const card: Card = {
	set: Set,
	name: { ja: "ハヤシガメ" },
	illustrator: "Kagemaru Himeno",
	category: "Pokemon",
	hp: 90,
	types: ["Grass"],

	description: { ja: "きれいな みずが わきでる ばしょを しっていて なかまの ポケモンを せなかに のせて そこまで はこぶ。" },
	stage: "Stage1",
	evolveFrom: { ja: "ナエトル" },
	level: 26,

	attacks: [
		{
			name: { ja: "すいとる" },
			damage: 30,
			cost: ["Grass", "Colorless"],
			effect: { ja: "自分のダメージカウンターを1個とる。" },
		},
		{
			name: { ja: "はっぱカッター" },
			damage: 60,
			cost: ["Grass", "Grass", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fire", value: "+20" }],
	resistances: [{ type: "Water", value: "-20" }],

	retreat: 3,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 678499,
				tcgplayer: 609043,
			},
		},
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 678499,
				tcgplayer: 609043,
			},
		},
	],
	rarity: "None",
	dexId: [388],
}

export default card

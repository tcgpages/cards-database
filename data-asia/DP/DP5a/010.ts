import { Card } from "../../../interfaces"
import Set from "../DP5a"

const card: Card = {
	set: Set,
	name: { ja: "リリーラ" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 80,
	types: ["Grass"],

	description: { ja: "およそ １おくねんまえの かいていで くらしていた こだいの ポケモン。 かがくの ちからで ふっかつした。" },
	stage: "Stage1",
	evolveFrom: { ja: "ねっこの化石" },
	level: 27,

	attacks: [
		{
			name: { ja: "おどろかす" },
			damage: 20,
			cost: ["Colorless"],
			effect: { ja: "相手の手札から、オモテを見ないでカードを1枚選ぶ。その後、そのカードを見てから相手の山札にもどし、山札を切る。" },
		},
		{
			name: { ja: "すいとる" },
			damage: 30,
			cost: ["Grass", "Colorless"],
			effect: { ja: "自分のダメージカウンターを2個とる。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "+20" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698454,
				tcgplayer: 606910,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698454,
				tcgplayer: 606910,
			},
		},
	],
	rarity: "Common",
	dexId: [345],
}

export default card

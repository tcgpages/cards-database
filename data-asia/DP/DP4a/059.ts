import { Card } from "../../../interfaces"
import Set from "../DP4a"

const card: Card = {
	set: Set,
	name: { ja: "ダークライ" },
	illustrator: "Masakazu Fukuda",
	category: "Pokemon",
	hp: 70,
	types: ["Darkness"],
	stage: "Basic",
	level: 38,

	attacks: [
		{
			name: { ja: "てをのばす" },
			cost: [],
			effect: { ja: "自分の山札のエネルギーを1枚、相手プレイヤーに見せてから、手札に加える。その後、山札を切る。" },
		},
		{
			name: { ja: "やみのついげき" },
			damage: 50,
			cost: ["Darkness", "Darkness", "Darkness"],
			effect: { ja: "相手が「クレセリア」なら、このワザのダメージは「100」になる。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "+20" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698719,
				tcgplayer: 606752,
			},
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 698719 },
		},
	],
	rarity: "Holo Rare",
	dexId: [491],
}

export default card

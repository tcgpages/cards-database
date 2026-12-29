import { Card } from "../../../interfaces"
import Set from "../L2-Sh"

const card: Card = {
	set: Set,
	name: { ja: "トロピウス" },
	illustrator: "Masakazu Fukuda",
	category: "Pokemon",
	hp: 90,
	types: ["Grass"],

	description: { ja: "くびの フサは 1ねんに 2かい みを つける。 あまくて おいしい。 なんごくの こどもの おやつだ。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "もぎたてフルーツ" },
			cost: ["Grass"],
			effect: { ja: "自分のベンチポケモン1匹のHPを「60」回復する。" },
		},
		{
			name: { ja: "カッターウインド" },
			damage: 40,
			cost: ["Colorless", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 669106 },
		},
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 669106,
				tcgplayer: 611124,
			},
		},
	],
	rarity: "None",
	dexId: [357],
}

export default card

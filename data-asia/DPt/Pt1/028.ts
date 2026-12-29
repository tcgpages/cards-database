import { Card } from "../../../interfaces"
import Set from "../Pt1"

const card: Card = {
	set: Set,
	name: { ja: "ギャラドスG" },
	illustrator: "Kent Kanetsuna",
	category: "Pokemon",
	hp: 110,
	types: ["Water"],
	stage: "Basic",
	level: 46,

	attacks: [
		{
			name: { ja: "のたうちまわる" },
			cost: ["Water", "Colorless", "Colorless"],
			effect: { ja: "相手の場のポケモン全員に対して、それぞれ1回ずつコインを投げ、オモテが出たポケモン全員に、それぞれ30ダメージ。" },
		},
		{
			name: { ja: "ひきしお" },
			damage: "100-",
			cost: ["Water", "Water", "Colorless", "Colorless"],
			effect: { ja: "このワザのダメージは、自分のダメージカウンター×10ダメージぶん、小さくなる。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 678610,
				tcgplayer: 607072,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 678610 },
		},
	],
	rarity: "Rare",
	dexId: [130],
	suffix: "SP",
}

export default card

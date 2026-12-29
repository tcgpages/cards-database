import { Card } from "../../../interfaces"
import Set from "../BW9"

const card: Card = {
	set: Set,
	name: { ja: "パルキアEX" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 180,
	types: ["Dragon"],
	stage: "Basic",
	suffix: "EX",

	attacks: [
		{
			name: { ja: "ひるがえす" },
			damage: 50,
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "のぞむなら、このポケモンをベンチポケモンと入れ替えてよい。" },
		},
		{
			name: { ja: "ディメンションヒール" },
			damage: 80,
			cost: ["Grass", "Water", "Colorless", "Colorless"],
			effect: { ja: "このポケモンについている「プラズマエネルギー」の数×20ダメージぶん、このポケモンのHPを回復する。" },
		},
	],

	weaknesses: [{ type: "Dragon", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 567593 },
		},
		{
			type: "holo",
			thirdParty: {
				cardmarket: 567593,
				tcgplayer: 602755,
			},
		},
	],
	rarity: "Ultra Rare",
	dexId: [484],
}

export default card

import { Card } from "../../../interfaces"
import Set from "../L-P"

const card: Card = {
	set: Set,
	name: { ja: "クレセリア" },
	illustrator: "Wataru Kawahara",
	category: "Pokemon",
	hp: 90,
	types: ["Psychic"],

	description: { ja: "みかづきに ちかい よるほど しっぽから のびる オーロラは ながく うつくしくなる。" },
	stage: "Basic",

	abilities: [
		{
			type: "Poke-BODY",
			name: { ja: "みかづきのオーラ" },
			effect: { ja: "自分の場に「ダークライ」がいるなら、ポケモンチェックのたび、このポケモンのHPを「10」回復する。" },
		},
	],

	attacks: [
		{
			name: { ja: "ルナフライト" },
			damage: "80-",
			cost: ["Psychic", "Psychic", "Colorless"],
			effect: { ja: "このポケモンにのっているダメカンの数×10ダメージぶん、このワザのダメージは小さくなる。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			foil: "cosmos",
			thirdParty: {
				tcgplayer: 608559,
				cardmarket: 566096,
			},
		},
	],
	rarity: "Promo",
	dexId: [488],
}

export default card

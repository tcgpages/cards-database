import { Card } from "../../../interfaces"
import Set from "../XY11b"

const card: Card = {
	set: Set,
	name: { ja: "マギアナEX" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 160,
	types: ["Metal"],
	stage: "Basic",
	suffix: "EX",

	abilities: [
		{
			type: "Ability",
			name: { ja: "ミスティックハート" },
			effect: { ja: "このポケモンがいるかぎり、鋼エネルギーがついている自分のポケモン全員は、相手のポケモンが使うワザの効果を受けない。（すでに受けている効果はなくならない。）" },
		},
	],

	attacks: [
		{
			name: { ja: "ソウルブラスター" },
			damage: 120,
			cost: ["Metal", "Colorless", "Colorless"],
			effect: { ja: "次の自分の番、このポケモンが使う「ソウルブラスター」のダメージは「60」になる。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 562594,
				tcgplayer: 603291,
			},
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 562594 },
		},
	],
	rarity: "Double rare",
	dexId: [801],
}

export default card

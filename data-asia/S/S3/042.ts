import { Card } from "../../../interfaces"
import Set from "../S3"

const card: Card = {
	set: Set,
	name: { ja: "ミミッキュ" },
	illustrator: "Ryota Murayama",
	category: "Pokemon",
	hp: 70,
	types: ["Psychic"],

	description: { ja: "怖がられないように ピカチュウに 似せた ボロ布を かぶっているが 余計に 不気味に なってしまった。" },
	stage: "Basic",

	abilities: [
		{
			type: "Ability",
			name: { ja: "いやしジャマー" },
			effect: { ja: "このポケモンがいるかぎり、相手のベンチポケモン全員のHPは、回復しない。" },
		},
	],

	attacks: [
		{
			name: { ja: "ツメできりさく" },
			damage: 30,
			cost: ["Psychic", "Colorless"],
		},
	],

	weaknesses: [{ type: "Darkness", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-30" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 568747 },
		},
	],
	regulationMark: "D",
	rarity: "Uncommon",
	dexId: [778],
}

export default card

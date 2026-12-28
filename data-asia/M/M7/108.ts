import { Card } from "../../../interfaces"
import Set from "../M7"

const card: Card = {
	set: Set,
	name: { ja: "メガアブソルZex" },
	illustrator: "DOM",
	category: "Pokemon",
	hp: 270,
	types: ["Psychic"],
	stage: "Basic",
	suffix: "EX",

	attacks: [
		{
			name: { ja: "ブラッディフィアー" },
			damage: 160,
			cost: ["Psychic", "Psychic", "Colorless"],
			effect: { ja: "次の相手の番、相手は手札から特殊エネルギーを出してつけられず、スタジアムも出せない。" },
		},
	],

	weaknesses: [{ type: "Darkness", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-30" }],

	retreat: 1,

	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 735494 },
		},
	],
	regulationMark: "J",
	rarity: "Special illustration rare",
	dexId: [359],
}

export default card

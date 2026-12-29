import { Card } from "../../../interfaces"
import Set from "../MBD"

const card: Card = {
	set: Set,
	name: { ja: "メガディアンシーex" },
	illustrator: "aky CG Works",
	category: "Pokemon",
	hp: 270,
	types: ["Psychic"],
	stage: "Basic",
	suffix: "EX",

	abilities: [
		{
			type: "Ability",
			name: { ja: "ダイヤコート" },
			effect: { ja: "このポケモンが受けるワザのダメージは「-30」される。" },
		},
	],

	attacks: [
		{
			name: { ja: "ガーランドレイ" },
			damage: "120×",
			cost: ["Psychic", "Psychic"],
			effect: { ja: "このポケモンについているエネルギーを2枚までトラッシュし、その枚数×120ダメージ。" },
		},
	],

	weaknesses: [{ type: "Metal", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 653861 },
		},
	],
	regulationMark: "I",
	rarity: "None",
	dexId: [719],
}

export default card

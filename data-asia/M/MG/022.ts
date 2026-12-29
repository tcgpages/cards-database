import { Card } from "../../../interfaces"
import Set from "../MG"

const card: Card = {
	set: Set,
	name: { ja: "メガカイリューex" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 370,
	types: ["Dragon"],
	stage: "Stage2",
	evolveFrom: { ja: "ハクリュー" },
	suffix: "EX",

	abilities: [
		{
			type: "Ability",
			name: { ja: "スカイキャリー" },
			effect: { ja: "自分の番に1回使える。自分のバトルポケモンをベンチポケモンと入れ替える。" },
		},
	],

	attacks: [
		{
			name: { ja: "リューノグライド" },
			damage: 330,
			cost: ["Water", "Lightning", "Lightning"],
			effect: { ja: "このポケモンについているエネルギーを2個選び、トラッシュする。" },
		},
	],

	weaknesses: [],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 732912 },
		},
	],
	regulationMark: "I",
	rarity: "None",
	dexId: [149],
}

export default card

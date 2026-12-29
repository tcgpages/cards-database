import { Card } from "../../../interfaces"
import Set from "../S1a"

const card: Card = {
	set: Set,
	name: { ja: "トランセル" },
	illustrator: "Asako Ito",
	category: "Pokemon",
	hp: 80,
	types: ["Grass"],

	description: { ja: "進化を 待っている 状態。 硬くなる ことしか できないので 襲われないよう じっとしている。" },
	stage: "Stage1",
	evolveFrom: { ja: "キャタピー" },

	abilities: [
		{
			type: "Ability",
			name: { ja: "てきおうしんか" },
			effect: { ja: "このポケモンは、最初の自分の番や出したばかりの番でも進化できる。" },
		},
	],

	attacks: [
		{
			name: { ja: "ぶつかる" },
			damage: 20,
			cost: ["Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 570185 },
		},
	],
	regulationMark: "D",
	rarity: "Common",
	dexId: [11],
}

export default card

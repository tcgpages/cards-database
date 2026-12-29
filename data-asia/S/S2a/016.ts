import { Card } from "../../../interfaces"
import Set from "../S2a"

const card: Card = {
	set: Set,
	name: { ja: "マルヤクデV" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 210,
	types: ["Fire"],
	stage: "Basic",
	suffix: "V",

	attacks: [
		{
			name: { ja: "ねつほうしゃ" },
			damage: 20,
			cost: ["Fire"],
			effect: { ja: "のぞむなら、このポケモンについているエネルギーを1個選び、トラッシュする。その場合、相手のバトルポケモンについているエネルギーを1個選び、トラッシュする。" },
		},
		{
			name: { ja: "バーニングトレイン" },
			damage: 180,
			cost: ["Fire", "Fire", "Fire", "Fire"],
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 570289 },
		},
	],
	regulationMark: "D",
	rarity: "Holo Rare V",
	dexId: [851],
}

export default card

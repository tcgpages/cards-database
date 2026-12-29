import { Card } from "../../../interfaces"
import Set from "../SMP2"

const card: Card = {
	set: Set,
	name: { ja: "バリヤード" },
	illustrator: "MPC Film",
	category: "Pokemon",
	hp: 80,
	types: ["Psychic"],

	description: { ja: "素晴らしい パントマイムの 腕前。 見とれている 間に いつの間にか 本当に 壁が できているのだ。" },
	stage: "Basic",

	abilities: [
		{
			type: "Ability",
			name: { ja: "パントマイム" },
			effect: { ja: "自分の番に、このカードを手札からベンチに出したとき、1回使える。ウラになっている自分のサイドを1枚、自分の山札の一番上のカードと入れ替える。" },
		},
	],

	attacks: [
		{
			name: { ja: "ジャグリング" },
			damage: "20×",
			cost: ["Psychic", "Colorless"],
			effect: { ja: "コインを4回投げ、オモテの数×20ダメージ。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 596454 },
		},
	],
	regulationMark: "C",
	rarity: "Common",
	dexId: [122],
}

export default card

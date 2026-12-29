import { Card } from "../../../interfaces"
import Set from "../S1W"

const card: Card = {
	set: Set,
	name: { ja: "オトスパス" },
	illustrator: "Shin Nagasawa",
	category: "Pokemon",
	hp: 130,
	types: ["Fighting"],

	description: { ja: "全身が 筋肉の 塊。 触手を 使って 繰りだす 絞め技の 威力は 凄まじい。" },
	stage: "Stage1",
	evolveFrom: { ja: "タタッコ" },

	attacks: [
		{
			name: { ja: "たこがため" },
			cost: ["Fighting", "Fighting"],
			effect: {
				ja: "このワザを受けたポケモンは、ワザを使うためのエネルギーが無エネルギー2個ぶん多くなり、にげられない。この効果は、この「オトスパス」がバトル場をはなれるまで続き、重ならない。",
			},
		},
		{
			name: { ja: "ハードスイング" },
			damage: 130,
			cost: ["Fighting", "Fighting", "Colorless"],
			effect: { ja: "このワザのダメージは抵抗力を計算しない。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 568546 },
		},
	],
	regulationMark: "D",
	rarity: "Uncommon",
	dexId: [853],
}

export default card

import { Card } from "../../../interfaces"
import Set from "../BW4"

const card: Card = {
	set: Set,
	name: { ja: "ポッタイシ" },
	illustrator: "Suwama Chiaki",
	category: "Pokemon",
	hp: 80,
	types: ["Water"],

	description: { ja: "どの ポッタイシも 自分が 一番 偉いと 考えるため 群れを 作ることは 不可能だ。" },
	stage: "Stage1",
	evolveFrom: { ja: "ポッチャマ" },

	attacks: [
		{
			name: { ja: "するどいはね" },
			damage: 20,
			cost: ["Colorless"],
		},
		{
			name: { ja: "みだれづき" },
			damage: "30×",
			cost: ["Water", "Colorless", "Colorless"],
			effect: { ja: "コインを3回投げ、オモテの数×30ダメージ。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 569253,
				tcgplayer: 601408,
			},
		},
	],
	rarity: "Common",
	dexId: [394],
}

export default card

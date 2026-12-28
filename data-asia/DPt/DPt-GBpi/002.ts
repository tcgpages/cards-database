import { Card } from "../../../interfaces"
import Set from "../DPt-GBpi"

const card: Card = {
	set: Set,
	name: { ja: "チェリム" },
	illustrator: "Saya Tsuruta",
	category: "Pokemon",
	hp: 80,
	types: ["Grass"],

	description: { ja: "つよい ひざしを かんじとると とざしていた はなびらを ひろげ ぜんしんで にっこうを あびる。" },
	stage: "Stage1",
	evolveFrom: { ja: "チェリンボ" },
	level: 29,

	attacks: [
		{
			name: { ja: "ぶつかる" },
			damage: 20,
			cost: [],
		},
		{
			name: { ja: "はなびらのまい" },
			damage: "30×",
			cost: ["Grass"],
			effect: { ja: "コインを3回投げ、オモテ×30ダメージ。自分をこんらんにする。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "+20" }],
	resistances: [{ type: "Water", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 678415 },
		},
	],
	rarity: "None",
	dexId: [421],
}

export default card

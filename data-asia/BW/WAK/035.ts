import { Card } from "../../../interfaces"
import Set from "../WAK"

const card: Card = {
	set: Set,
	name: { ja: "ゾロアーク" },
	illustrator: "Mitsuhiro Arita",
	category: "Pokemon",
	hp: 100,
	types: ["Darkness"],

	description: { ja: "ゾロアークを 捕らえようとした 人を 幻の 景色の中に 閉じこめ こらしめた といわれる。" },
	stage: "Stage1",
	evolveFrom: { ja: "ゾロア" },

	attacks: [
		{
			name: { ja: "ひっかく" },
			damage: 30,
			cost: ["Darkness", "Colorless"],
		},
		{
			name: { ja: "クロスブロー" },
			damage: "30×",
			cost: ["Darkness", "Darkness", "Colorless"],
			effect: { ja: "コインを4回投げ、オモテの数×30ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "holo",
			thirdParty: { cardmarket: 567937 },
		},
	],
	rarity: "None",
	dexId: [571],
}

export default card

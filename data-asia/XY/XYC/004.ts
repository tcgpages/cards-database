import { Card } from "../../../interfaces"
import Set from "../XYC"

const card: Card = {
	set: Set,
	name: { ja: "カラマネロ" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 100,
	types: ["Darkness"],

	description: { ja: "ポケモンで 一番 強力な 催眠術を 使う。 相手を 意のままに 操ってしまうのだ。" },
	stage: "Stage1",
	evolveFrom: { ja: "マーイーカ" },

	attacks: [
		{
			name: { ja: "ブレインパニック" },
			damage: 30,
			cost: ["Colorless"],
			effect: { ja: "次の相手の番、このワザを受けたポケモンがワザを使うとき、相手はコインを1回投げる。ウラならそのワザは失敗。" },
		},
		{
			name: { ja: "つらぬく" },
			damage: 70,
			cost: ["Darkness", "Darkness", "Colorless"],
			effect: { ja: "このワザのダメージは抵抗力の計算をしない。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 563918,
				tcgplayer: 605138,
			},
		},
	],
	rarity: "None",
	dexId: [687],
}

export default card

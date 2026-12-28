import { Card } from "../../../interfaces"
import Set from "../XYC"

const card: Card = {
	set: Set,
	name: { ja: "ゴロンダ" },
	illustrator: "Hitoshi Ariga",
	category: "Pokemon",
	hp: 120,
	types: ["Darkness"],

	description: { ja: "気性が 荒く ケンカっ早いが 弱いものいじめは 許さない。 葉っぱで 敵の 動きを 読む。" },
	stage: "Stage1",
	evolveFrom: { ja: "ヤンチャム" },

	attacks: [
		{
			name: { ja: "ダメージラッシュ" },
			damage: "30+",
			cost: ["Darkness", "Colorless"],
			effect: { ja: "ウラが出るまでコインを投げ、オモテの数×30ダメージを追加。" },
		},
		{
			name: { ja: "ダブルラリアット" },
			damage: "80×",
			cost: ["Darkness", "Darkness", "Colorless", "Colorless"],
			effect: { ja: "コインを2回投げ、オモテの数×80ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 3,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 563916,
				tcgplayer: 605136,
			},
		},
	],
	rarity: "None",
	dexId: [675],
}

export default card

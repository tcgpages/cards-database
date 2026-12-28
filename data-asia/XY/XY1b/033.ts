import { Card } from "../../../interfaces"
import Set from "../XY1b"

const card: Card = {
	set: Set,
	name: { ja: "ドサイドン" },
	illustrator: "Naoki Saito",
	category: "Pokemon",
	hp: 160,
	types: ["Fighting"],

	description: { ja: "手のひらの 穴から イシツブテを 発射。 全身の プロテクターは 火山の 噴火にも 耐えられる。" },
	stage: "Stage2",
	evolveFrom: { ja: "サイドン" },

	attacks: [
		{
			name: { ja: "ロックブラスト" },
			damage: "50×",
			cost: ["Fighting"],
			effect: { ja: "このポケモンについている闘エネルギーの数ぶんコインを投げ、オモテの数×50ダメージ。" },
		},
		{
			name: { ja: "がんせきほう" },
			damage: 130,
			cost: ["Fighting", "Fighting", "Colorless", "Colorless"],
			effect: { ja: "このワザのダメージは弱点・抵抗力の計算をしない。次の自分の番、このポケモンはワザを使えない。" },
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 4,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564460,
				tcgplayer: 603187,
			},
		},
		{
			type: "holo",
			thirdParty: {
				cardmarket: 564460,
				tcgplayer: 603187,
			},
		},
	],
	rarity: "Rare",
	dexId: [464],
}

export default card

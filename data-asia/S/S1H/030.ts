import { Card } from "../../../interfaces"
import Set from "../S1H"

const card: Card = {
	set: Set,
	name: { ja: "ドサイドン" },
	illustrator: "Satoshi Shirai",
	category: "Pokemon",
	hp: 190,
	types: ["Fighting"],

	description: { ja: "プロテクターで 攻撃を 弾き 相手が ひるんだ ところを 自慢の ドリルで つらぬく。" },
	stage: "Stage2",
	evolveFrom: { ja: "サイドン" },

	attacks: [
		{
			name: { ja: "がんせきおとし" },
			damage: 90,
			cost: ["Fighting", "Colorless", "Colorless"],
			effect: { ja: "このワザのダメージは抵抗力を計算しない。" },
		},
		{
			name: { ja: "がんばんシェイク" },
			damage: 120,
			cost: ["Fighting", "Fighting", "Colorless", "Colorless"],
			effect: { ja: "ダメカンがのっているおたがいのベンチポケモン全員にも、それぞれ60ダメージ。［ベンチは弱点・抵抗力を計算しない。］" },
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 4,

	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 568488 },
		},
	],
	regulationMark: "D",
	rarity: "Rare",
	dexId: [464],
}

export default card

import { Card } from "../../../interfaces"
import Set from "../SMH"

const card: Card = {
	set: Set,
	name: { ja: "レントラー" },
	illustrator: "Akira Komayama",
	category: "Pokemon",
	hp: 150,
	types: ["Lightning"],

	description: { ja: "レントラーの 透視能力は 危険な ものを 発見するとき とても 役に立つのだ。" },
	stage: "Stage2",
	evolveFrom: { ja: "ルクシオ" },

	abilities: [
		{
			type: "Ability",
			name: { ja: "いかくのキバ" },
			effect: { ja: "このポケモンがバトル場にいるかぎり、相手のバトルポケモンが使うワザのダメージは、すべて「-30」される。" },
		},
	],

	attacks: [
		{
			name: { ja: "ボルテージアロー" },
			cost: ["Lightning", "Lightning", "Colorless"],
			effect: { ja: "このポケモンについている雷エネルギーをすべてトラッシュし、相手のポケモン1匹に、150ダメージ。［ベンチは弱点・抵抗力を計算しない。］" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Metal", value: "-20" }],

	retreat: 0,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564916,
				tcgplayer: 599253,
			},
		},
	],
	regulationMark: "B",
	rarity: "None",
	dexId: [405],
}

export default card

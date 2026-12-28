import { Card } from "../../../interfaces"
import Set from "../SMI"

const card: Card = {
	set: Set,
	name: { ja: "サンダースGX" },
	illustrator: "PLANETA Otani",
	category: "Pokemon",
	hp: 200,
	types: ["Lightning"],
	stage: "Stage1",
	evolveFrom: { ja: "イーブイ" },
	suffix: "GX",

	attacks: [
		{
			name: { ja: "エレキバレット" },
			damage: 30,
			cost: ["Lightning"],
			effect: { ja: "相手のベンチポケモン1匹にも、30ダメージ。［ベンチは弱点・抵抗力を計算しない。］" },
		},
		{
			name: { ja: "ヘッドボルト" },
			damage: 110,
			cost: ["Lightning", "Colorless"],
		},
		{
			name: { ja: "スピードランGX" },
			damage: 110,
			cost: ["Lightning", "Colorless"],
			effect: { ja: "次の相手の番、このポケモンはワザのダメージや効果を受けない。［対戦中、自分はGXワザを1回しか使えない。］" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Metal", value: "-20" }],

	retreat: 0,

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 564853,
				tcgplayer: 596683,
			},
		},
	],
	regulationMark: "C",
	rarity: "None",
	dexId: [135],
}

export default card

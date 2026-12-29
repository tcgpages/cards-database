import { Card } from "../../../interfaces"
import Set from "../S1H"

const card: Card = {
	set: Set,
	name: { ja: "サイドン" },
	illustrator: "KEIICHIRO ITO",
	category: "Pokemon",
	hp: 120,
	types: ["Fighting"],

	description: { ja: "全身を よろいのような 皮膚で 守っている。 ２０００度の マグマの 中でも 生きられる。" },
	stage: "Stage1",
	evolveFrom: { ja: "サイホーン" },

	attacks: [
		{
			name: { ja: "つのドリル" },
			damage: 50,
			cost: ["Fighting", "Colorless", "Colorless"],
		},
		{
			name: { ja: "いわなだれ" },
			damage: 100,
			cost: ["Fighting", "Fighting", "Colorless", "Colorless"],
			effect: { ja: "相手のベンチポケモン2匹にも、それぞれ10ダメージ。［ベンチは弱点・抵抗力を計算しない。］" },
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 4,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 568486 },
		},
	],
	regulationMark: "D",
	rarity: "Uncommon",
	dexId: [112],
}

export default card

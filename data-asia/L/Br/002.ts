import { Card } from "../../../interfaces"
import Set from "../Br"

const card: Card = {
	set: Set,
	name: { ja: "ライチュウ" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 80,
	types: ["Lightning"],

	description: { ja: "でんきが たまってくると きんにくが しげきされ いつもより こうげきてきに なってしまう。" },
	stage: "Stage1",
	evolveFrom: { ja: "ピカチュウ" },

	attacks: [
		{
			name: { ja: "コッペパンチ" },
			damage: 30,
			cost: ["Colorless"],
		},
		{
			name: { ja: "スパーク" },
			damage: 40,
			cost: ["Lightning", "Colorless"],
			effect: { ja: "相手のベンチポケモン1匹にも、20ダメージ。［ベンチへのダメージは弱点・抵抗力の計算をしない。］" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Metal", value: "-20" }],

	retreat: 0,

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 669905 },
		},
		{
			type: "holo",
			thirdParty: { tcgplayer: 609444 },
		},
	],
	rarity: "None",
	dexId: [26],
}

export default card

import { Card } from "../../../interfaces"
import Set from "../L1a"

const card: Card = {
	set: Set,
	name: { ja: "オコリザル" },
	illustrator: "Sachiko Adachi",
	category: "Pokemon",
	hp: 90,
	types: ["Fighting"],

	description: { ja: "ねているときに ちかよると ねぼけたまま おこりだして わけもわからず おいかけてくる。" },
	stage: "Stage1",
	evolveFrom: { ja: "マンキー" },

	attacks: [
		{
			name: { ja: "けたぐり" },
			damage: 30,
			cost: ["Colorless", "Colorless"],
		},
		{
			name: { ja: "ビバップパンチ" },
			cost: ["Fighting", "Fighting"],
			effect: { ja: "相手のポケモンを1匹選ぶ。ウラが出るまでコインを投げ続け、オモテ×50ダメージを、選んだポケモンに与える。［ベンチへのダメージは弱点・抵抗力の計算をしない。］" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 669957,
				tcgplayer: 608046,
			},
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: { cardmarket: 669957 },
		},
	],
	rarity: "Rare",
	dexId: [57],
}

export default card

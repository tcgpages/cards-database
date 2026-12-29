import { Card } from "../../../interfaces"
import Set from "../L2-Sh"

const card: Card = {
	set: Set,
	name: { ja: "フォレトス" },
	illustrator: "Kagemaru Himeno",
	category: "Pokemon",
	hp: 80,
	types: ["Metal"],

	description: { ja: "きに くっついたまま うごかない。 かたいカラの はへんを ばらまいて ちかづくものを おいはらう。" },
	stage: "Stage1",
	evolveFrom: { ja: "クヌギダマ" },

	attacks: [
		{
			name: { ja: "トゲをまく" },
			cost: ["Metal"],
			effect: { ja: "相手のポケモン全員に、それぞれ10ダメージ。［ベンチへのダメージは弱点・抵抗力の計算をしない。］" },
		},
		{
			name: { ja: "ジャイロボール" },
			damage: 30,
			cost: ["Metal", "Colorless"],
			effect: { ja: "のぞむなら、このポケモンをベンチポケモンと入れ替えてよい。その場合、相手は相手のバトルポケモンをベンチポケモンと入れ替える。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 669108 },
		},
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 669108,
				tcgplayer: 611126,
			},
		},
	],
	rarity: "None",
	dexId: [205],
}

export default card

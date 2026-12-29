import { Card } from "../../../interfaces"
import Set from "../L2-Sb"

const card: Card = {
	set: Set,
	name: { ja: "ドンカラス" },
	illustrator: "kawayoo",
	category: "Pokemon",
	hp: 90,
	types: ["Darkness"],

	description: { ja: "なさけようしゃない せいかく。 こぶんの ヤミカラスの しっぱいは ぜったいに ゆるさないと いわれる。" },
	stage: "Stage1",
	evolveFrom: { ja: "ヤミカラス" },

	attacks: [
		{
			name: { ja: "ふきとばし" },
			damage: 20,
			cost: ["Colorless", "Colorless"],
			effect: { ja: "相手のバトルポケモンをベンチポケモンと入れ替える。［バトル場に出すポケモンは相手が選ぶ。］" },
		},
		{
			name: { ja: "やみうち" },
			cost: ["Darkness", "Darkness"],
			effect: { ja: "ダメカンがのっている相手のポケモン1匹に、50ダメージ。［ベンチへのダメージは弱点・抵抗力の計算をしない。］" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 669089 },
		},
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 669089,
				tcgplayer: 611145,
			},
		},
	],
	rarity: "None",
	dexId: [430],
}

export default card

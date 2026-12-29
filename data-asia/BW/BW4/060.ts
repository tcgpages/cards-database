import { Card } from "../../../interfaces"
import Set from "../BW4"

const card: Card = {
	set: Set,
	name: { ja: "ハーデリア" },
	illustrator: "Naoyo Kimura",
	category: "Pokemon",
	hp: 80,
	types: ["Colorless"],

	description: { ja: "マントのように 体を おおう 黒い 体毛は とても 硬い。 受けた ダメージを 減らしてくれる。" },
	stage: "Stage1",
	evolveFrom: { ja: "ヨーテリー" },

	attacks: [
		{
			name: { ja: "ほえる" },
			cost: ["Colorless"],
			effect: { ja: "相手のバトルポケモンをベンチポケモンと入れ替える。［バトル場に出すポケモンは相手が選ぶ。］" },
		},
		{
			name: { ja: "たいあたり" },
			damage: 30,
			cost: ["Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 569293,
				tcgplayer: 601389,
			},
		},
	],
	rarity: "Common",
	dexId: [507],
}

export default card

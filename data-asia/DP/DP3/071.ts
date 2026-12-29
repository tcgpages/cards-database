import { Card } from "../../../interfaces"
import Set from "../DP3"

const card: Card = {
	set: Set,
	name: { ja: "キルリア" },
	illustrator: "Masakazu Fukuda",
	category: "Pokemon",
	hp: 80,
	types: ["Psychic"],

	description: { ja: "トレーナーの きもちを びんかんに キャッチする ちからを もつ。 たのしくなると おどりはじめる。" },
	stage: "Stage1",
	evolveFrom: { ja: "ラルトス" },
	level: 28,

	attacks: [
		{
			name: { ja: "サイコリサーチ" },
			cost: ["Psychic"],
			effect: { ja: "自分のトラッシュの「サポーター」を1枚選び、そのカードの効果を、このワザの効果として使う。（選んだカードは、トラッシュにおいたまま。）" },
		},
		{
			name: { ja: "テレキネシス" },
			cost: ["Psychic", "Colorless", "Colorless"],
			effect: { ja: "相手のポケモン1匹に、弱点・抵抗力に関係なく、40ダメージ。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "+20" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698842,
				tcgplayer: 605929,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698842,
				tcgplayer: 605929,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [281],
}

export default card

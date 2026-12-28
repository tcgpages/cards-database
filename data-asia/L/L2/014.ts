import { Card } from "../../../interfaces"
import Set from "../L2"

const card: Card = {
	set: Set,
	name: { ja: "キングドラ" },
	illustrator: "Shin Nagasawa",
	category: "Pokemon",
	hp: 130,
	types: ["Water"],

	description: { ja: "ちからを たくわえるため ふかい かいていで ねむっているらしい。 めざめると たつまきに なるという。" },
	stage: "Stage2",
	evolveFrom: { ja: "シードラ" },

	attacks: [
		{
			name: { ja: "ウォーターアロー" },
			cost: ["Water"],
			effect: { ja: "相手のポケモン1匹に、30ダメージ。［ベンチへのダメージは弱点・抵抗力の計算をしない。］" },
		},
		{
			name: { ja: "すいりゅうポンプ" },
			damage: "50+",
			cost: ["Water", "Colorless", "Colorless"],
			effect: { ja: "のぞむなら、30ダメージを追加してよい。その場合、このポケモンについているエネルギーを1個手札にもどす。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 669011,
				tcgplayer: 608808,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 669011 },
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: { cardmarket: 669011 },
		},
		{
			type: "reverse",
			foil: "mirror",
			thirdParty: { cardmarket: 669011 },
		},
	],
	rarity: "Uncommon",
	dexId: [230],
}

export default card

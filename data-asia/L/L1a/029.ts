import { Card } from "../../../interfaces"
import Set from "../L1a"

const card: Card = {
	set: Set,
	name: { ja: "オクタン" },
	illustrator: "Ken Sugimori",
	category: "Pokemon",
	hp: 80,
	types: ["Water"],

	description: { ja: "がんじょうな いしあたま。 きゅうばんつきの あしを からませ ひたすら あたまで うちすえる。" },
	stage: "Stage1",
	evolveFrom: { ja: "テッポウオ" },

	attacks: [
		{
			name: { ja: "スイッチほう" },
			cost: ["Water"],
			effect: { ja: "相手のポケモン1匹に、30ダメージ。このポケモンをベンチポケモンと入れ替える。［ベンチへのダメージは弱点・抵抗力の計算をしない。］" },
		},
		{
			name: { ja: "スミばくだん" },
			damage: 50,
			cost: ["Water", "Colorless", "Colorless"],
			effect: { ja: "次の相手の番、このワザを受けた相手のバトルポケモンは、ワザを使うときコインを1回投げ、ウラならそのワザは失敗。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 669943,
				tcgplayer: 608031,
			},
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: { cardmarket: 669943 },
		},
	],
	rarity: "Holo Rare",
	dexId: [224],
}

export default card

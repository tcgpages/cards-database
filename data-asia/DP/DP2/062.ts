import { Card } from "../../../interfaces"
import Set from "../DP2"

const card: Card = {
	set: Set,
	name: { ja: "バリヤード" },
	illustrator: "Kagemaru Himeno",
	category: "Pokemon",
	hp: 70,
	types: ["Psychic"],

	description: { ja: "パントマイムの たつじん。 みぶりてぶりで つくった カベは やがて ほんものに なるのだ。" },
	stage: "Basic",
	level: 33,

	abilities: [
		{
			type: "Poke-BODY",
			name: { ja: "くうきのかべ" },
			effect: {
				ja: "このボディーは、このポケモンが、ついているエネルギーが2枚以下の相手のポケモンからワザを受けるとき、はたらく。このポケモンは、そのダメージを受けない。このポケモンの進化前に「マネネ」のカードがあるなら、さらにその効果も受けない。",
			},
		},
	],

	attacks: [
		{
			name: { ja: "トリックプレイ" },
			cost: ["Psychic", "Colorless"],
			effect: {
				ja: "コインを1枚、相手プレイヤーに見せないように、バトル場の横におき、手でかくす。その後、相手プレイヤーは、そのコインがオモテかウラか答える。不正解なら、相手に50ダメージ。正解なら、自分に弱点・抵抗力に関係なく、20ダメージ。",
			},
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
				cardmarket: 699056,
				tcgplayer: 605827,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 699056,
				tcgplayer: 605827,
			},
		},
	],
	rarity: "Rare",
	dexId: [122],
}

export default card

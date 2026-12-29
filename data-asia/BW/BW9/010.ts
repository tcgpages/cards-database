import { Card } from "../../../interfaces"
import Set from "../BW9"

const card: Card = {
	set: Set,
	name: { ja: "ゲノセクトEX" },
	illustrator: "Eske Yoshinob",
	category: "Pokemon",
	hp: 170,
	types: ["Grass"],
	stage: "Basic",
	suffix: "EX",

	abilities: [
		{
			type: "Ability",
			name: { ja: "レッドシグナル" },
			effect: { ja: "この特性は、自分の手札から「プラズマエネルギー」をこのポケモンにつけるたび、1回使える。相手のベンチポケモンを1匹選び、バトルポケモンと入れ替える。" },
		},
	],

	attacks: [
		{
			name: { ja: "メガロキャノン" },
			damage: 100,
			cost: ["Grass", "Grass", "Colorless"],
			effect: { ja: "相手のベンチポケモンを1匹選び、そのポケモンにも20ダメージ。［ベンチへのダメージは弱点・抵抗力の計算をしない。］" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 567522,
				tcgplayer: 602729,
			},
		},
		{
			type: "holo",
			thirdParty: {
				cardmarket: 567522,
				tcgplayer: 602729,
			},
		},
	],
	rarity: "Rare",
	dexId: [649],
}

export default card

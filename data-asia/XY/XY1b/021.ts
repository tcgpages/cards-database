import { Card } from "../../../interfaces"
import Set from "../XY1b"

const card: Card = {
	set: Set,
	name: { ja: "ビリリダマ" },
	illustrator: "Atsuko Nishida",
	category: "Pokemon",
	hp: 50,
	types: ["Lightning"],

	description: { ja: "モンスターボールが 売り出されたのと 同じ 時期に 発見された。 なにか 関係があると いわれる。" },
	stage: "Basic",

	abilities: [
		{
			type: "Ability",
			name: { ja: "みちづれボンバー" },
			effect: {
				ja: "このポケモンが、バトル場で相手のポケモンからワザのダメージを受けてきぜつしたとき、自分はコインを1回投げる。オモテなら、ワザを使ったポケモンにダメカンを5個のせる。",
			},
		},
	],

	attacks: [
		{
			name: { ja: "ころがる" },
			damage: 10,
			cost: ["Colorless"],
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564448,
				tcgplayer: 603199,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564448,
				tcgplayer: 603199,
			},
		},
	],
	rarity: "Common",
	dexId: [100],
}

export default card

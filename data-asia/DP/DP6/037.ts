import { Card } from "../../../interfaces"
import Set from "../DP6"

const card: Card = {
	set: Set,
	name: { ja: "ロズレイド" },
	illustrator: "Mitsuhiro Arita",
	category: "Pokemon",
	hp: 90,
	types: ["Psychic"],
	stage: "Stage1",
	evolveFrom: { ja: "ロゼリア" },
	level: 40,

	abilities: [
		{
			type: "Poke-BODY",
			name: { ja: "かくしどく" },
			effect: { ja: "このポケモンが、バトル場で相手のワザのダメージを受けたとき（このポケモンのHPがなくなっても）、そのワザを使ったポケモンをどくにする。" },
		},
	],

	attacks: [
		{
			name: { ja: "しなるムチ" },
			cost: ["Colorless", "Colorless"],
			effect: { ja: "相手のポケモン1匹に、30ダメージ。コインを1回投げオモテなら、そのポケモンのエネルギーを1個トラッシュ。" },
		},
		{
			name: { ja: "ディープポイズン" },
			damage: "50+",
			cost: ["Psychic", "Psychic", "Colorless"],
			effect: { ja: "相手がどくなら、30ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "+20" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 690596,
				tcgplayer: 608210,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 690596,
				tcgplayer: 608210,
			},
		},
	],
	rarity: "Rare",
	dexId: [407],
}

export default card

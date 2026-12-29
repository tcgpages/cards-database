import { Card } from "../../../interfaces"
import Set from "../Pt2"

const card: Card = {
	set: Set,
	name: { ja: "サメハダー" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 90,
	types: ["Darkness"],
	stage: "Stage1",
	evolveFrom: { ja: "キバニア" },
	level: 43,

	abilities: [
		{
			type: "Poke-BODY",
			name: { ja: "エネシャーク" },
			effect: {
				ja: "このポケモンが、バトル場で相手のワザのダメージを受けたとき（このポケモンのHPがなくなっても）、このポケモンの持ち主はコインを1回投げる。オモテなら、そのワザを使ったポケモンのエネルギーを1個トラッシュ。",
			},
		},
	],

	attacks: [
		{
			name: { ja: "かみくだく" },
			damage: 20,
			cost: ["Darkness", "Colorless"],
			effect: { ja: "次の自分の番の終わりまで、このワザを受けた相手が受けるワザのダメージは、すべて「+40」される。" },
		},
		{
			name: { ja: "するどいキバ" },
			damage: 60,
			cost: ["Darkness", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Lightning", value: "+20" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 0,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 678140,
				tcgplayer: 607214,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 678140,
				tcgplayer: 607214,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [319],
}

export default card

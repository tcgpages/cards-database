import { Card } from "../../../interfaces"
import Set from "../Pt3"

const card: Card = {
	set: Set,
	name: { ja: "ガブリアス" },
	illustrator: "Mitsuhiro Arita",
	category: "Pokemon",
	hp: 130,
	types: ["Colorless"],
	stage: "Stage2",
	evolveFrom: { ja: "ガバイト" },
	level: 71,

	abilities: [
		{
			type: "Poke-BODY",
			name: { ja: "りゅうのいあつ" },
			effect: { ja: "このポケモンが、バトル場で相手のワザのダメージを受けたとき（このポケモンのHPがなくなっても）、そのワザを使ったポケモンのエネルギーを1個、相手の手札にもどす。" },
		},
	],

	attacks: [
		{
			name: { ja: "ガードクロー" },
			damage: 40,
			cost: ["Colorless", "Colorless"],
			effect: { ja: "次の相手の番、自分が受けるワザのダメージは、「-20」される。" },
		},
		{
			name: { ja: "スピードインパクト" },
			damage: "120-",
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "このワザのダメージは、相手のエネルギー×20ダメージぶん、小さくなる。" },
		},
	],

	weaknesses: [{ type: "Colorless", value: "+30" }],
	resistances: [],

	retreat: 0,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 677636,
				tcgplayer: 607403,
			},
		},
		{
			type: "holo",
			thirdParty: {
				cardmarket: 677636,
				tcgplayer: 607403,
			},
		},
	],
	rarity: "Holo Rare",
	dexId: [445],
}

export default card

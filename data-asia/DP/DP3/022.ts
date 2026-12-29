import { Card } from "../../../interfaces"
import Set from "../DP3"

const card: Card = {
	set: Set,
	name: { ja: "リザードン" },
	illustrator: "Daisuke Ito",
	category: "Pokemon",
	hp: 130,
	types: ["Fire"],

	description: { ja: "くるしい たたかいを けいけんした リザードンほど ほのおの おんどが たかくなると いわれている。" },
	stage: "Stage2",
	evolveFrom: { ja: "リザード" },
	level: 55,

	abilities: [
		{
			type: "Poke-BODY",
			name: { ja: "れっかのほのお" },
			effect: { ja: "相手のサイドの枚数が3枚以下なら、このポケモンが使うワザの、バトルポケモンに与えるダメージは、すべて「+50」される。" },
		},
	],

	attacks: [
		{
			name: { ja: "ブラストバーン" },
			damage: 120,
			cost: ["Fire", "Fire", "Fire", "Colorless"],
			effect: { ja: "コインを1回投げる。オモテなら2枚、ウラなら4枚のエネルギーを、自分からトラッシュ。（トラッシュできないなら、このワザは失敗。）" },
		},
	],

	weaknesses: [{ type: "Water", value: "+40" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 3,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698790,
				tcgplayer: 605896,
			},
		},
		{
			type: "holo",
			thirdParty: {
				cardmarket: 698790,
				tcgplayer: 605896,
			},
		},
	],
	rarity: "Holo Rare",
	dexId: [6],
}

export default card

import { Card } from "../../../interfaces"
import Set from "../DP3"

const card: Card = {
	set: Set,
	name: { ja: "エルレイド" },
	illustrator: "Daisuke Ito",
	category: "Pokemon",
	hp: 130,
	types: ["Fighting"],

	description: { ja: "のびちぢみする ひじの かたなで たたかう。いあいの めいしゅ。 れいぎ ただしい ポケモン。" },
	stage: "Stage2",
	evolveFrom: { ja: "キルリア" },
	level: 55,

	attacks: [
		{
			name: { ja: "ソニックブレード" },
			cost: ["Fighting", "Colorless"],
			effect: {
				ja: "相手の残りHPが「50」になるように、相手にダメージカウンターをのせる。のせた場合、相手を相手のベンチポケモンと入れ替える。入れ替えるベンチポケモンは相手プレイヤーが選ぶ。",
			},
		},
		{
			name: { ja: "サイコカッター" },
			damage: "60+",
			cost: ["Psychic", "Colorless", "Colorless"],
			effect: {
				ja: "のぞむなら、ウラになっている自分のサイドを好きなだけ選び、オモテにしてよい。その場合、オモテにした枚数×20ダメージを追加。（オモテにしたサイドは、そのカードをとるまでオモテのまま。）",
			},
		},
	],

	weaknesses: [{ type: "Psychic", value: "+30" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698852,
				tcgplayer: 605916,
			},
		},
		{
			type: "holo",
			thirdParty: {
				cardmarket: 698852,
				tcgplayer: 605916,
			},
		},
	],
	rarity: "Holo Rare",
	dexId: [475],
}

export default card

import { Card } from "../../../interfaces"
import Set from "../DP2"

const card: Card = {
	set: Set,
	name: { ja: "ユクシー" },
	illustrator: "Ryo Ueda",
	category: "Pokemon",
	hp: 60,
	types: ["Psychic"],

	description: { ja: "ちしきのかみ と よばれている。 めを あわせた ものの きおくを けしてしまう ちからを もつという。" },
	stage: "Basic",
	level: 50,

	abilities: [
		{
			type: "Poke-POWER",
			name: { ja: "メモリーアウト" },
			effect: {
				ja: "相手の番に、このポケモンが、相手のワザによるダメージを受けたとき（このポケモンのHPがなくなっても）、1回使える。ダメージを与えたポケモンは、次の相手の番、そのワザを使えない。",
			},
		},
	],

	attacks: [
		{
			name: { ja: "マインドオフ" },
			damage: "10+",
			cost: ["Psychic"],
			effect: { ja: "自分の場に「エムリット」「アグノム」がいるなら、20ダメージを追加し、相手をねむりにする。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "+20" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 699065,
				tcgplayer: 605801,
			},
		},
		{
			type: "holo",
			thirdParty: {
				cardmarket: 699065,
				tcgplayer: 605801,
			},
		},
	],
	rarity: "Holo Rare",
	dexId: [480],
}

export default card

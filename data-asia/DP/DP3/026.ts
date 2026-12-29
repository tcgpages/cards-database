import { Card } from "../../../interfaces"
import Set from "../DP3"

const card: Card = {
	set: Set,
	name: { ja: "ホウオウ" },
	illustrator: "Kazuyuki Kano",
	category: "Pokemon",
	hp: 90,
	types: ["Fire"],

	description: { ja: "なないろの つばさを もつ。 ホウオウを みた ものは えいえんの しあわせが やくそくされるという。" },
	stage: "Basic",
	level: 45,

	abilities: [
		{
			type: "Poke-POWER",
			name: { ja: "フェニックスターン" },
			effect: {
				ja: "相手の番に、ワザによるダメージで、このポケモンの残りHPがなくなったとき、1回使える。コインを1回投げオモテなら、このポケモンのダメージカウンターをすべてとり、エネルギー以外のついているカードをすべてトラッシュ。このポケモンはトラッシュされないが、1回きぜつしたことになり、相手プレイヤーはサイドを1枚とる。",
			},
		},
	],

	attacks: [
		{
			name: { ja: "にじいろのつばさ" },
			damage: "20×",
			cost: ["Colorless", "Colorless", "Colorless", "Colorless"],
			effect: { ja: "自分についている基本エネルギーのタイプの数×20ダメージ。" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698794,
				tcgplayer: 605923,
			},
		},
		{
			type: "holo",
			thirdParty: {
				cardmarket: 698794,
				tcgplayer: 605923,
			},
		},
	],
	rarity: "Holo Rare",
	dexId: [250],
}

export default card

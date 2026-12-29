import { Card } from "../../../interfaces"
import Set from "../DP5b"

const card: Card = {
	set: Set,
	name: { ja: "ダイノーズ" },
	illustrator: "Kent Kanetsuna",
	category: "Pokemon",
	hp: 90,
	types: ["Fighting"],

	description: { ja: "ぜんしんから つよい じりょくを だしている。３この チビノーズと よばれる ユニットを あやつる。" },
	stage: "Stage1",
	evolveFrom: { ja: "ノズパス" },
	level: 46,

	abilities: [
		{
			type: "Poke-BODY",
			name: { ja: "はがねコート" },
			effect: { ja: "このポケモンが相手のワザで受けるダメージは、このポケモンの鋼エネルギー×10ダメージぶん、小さくなる。小さくなるダメージは、鋼エネルギー2個ぶんまで。" },
		},
	],

	attacks: [
		{
			name: { ja: "メタルボンバー" },
			damage: 60,
			cost: ["Fighting", "Colorless", "Colorless"],
			effect: {
				ja: "自分の鋼エネルギーの数ぶんまで、相手のベンチポケモンを選ぶ。その後、選んだポケモン全員にも、それぞれ20ダメージ。（同じポケモンを何回選んでも、与えるダメージは20ダメージ。）",
			},
		},
	],

	weaknesses: [{ type: "Water", value: "+20" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698403,
				tcgplayer: 606993,
			},
		},
		{
			type: "holo",
			thirdParty: {
				cardmarket: 698403,
				tcgplayer: 606993,
			},
		},
	],
	rarity: "Holo Rare",
	dexId: [476],
}

export default card

import { Card } from "../../../interfaces"
import Set from "../CP5"

const card: Card = {
	set: Set,
	name: { ja: "ジラーチ" },
	illustrator: "Kagemaru Himeno",
	category: "Pokemon",
	hp: 70,
	types: ["Metal"],

	description: { ja: "１０００年間で ７日だけ 目を 覚まし どんな 願い事でも かなえる 力を 使うという。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "さきゆめ" },
			cost: ["Metal"],
			effect: { ja: "自分の山札を3枚引く。このポケモンをねむりにする。" },
		},
		{
			name: { ja: "アイアンヘッド" },
			damage: "30×",
			cost: ["Colorless", "Colorless"],
			effect: { ja: "ウラが出るまでコインを投げ、オモテの数×30ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 560402,
				tcgplayer: 606032,
			},
		},
	],
	rarity: "None",
	dexId: [385],
}

export default card

import { Card } from "../../../interfaces"
import Set from "../DP1a"

const card: Card = {
	set: Set,
	name: { ja: "サイドン" },
	illustrator: "Naoyo Kimura",
	category: "Pokemon",
	hp: 90,
	types: ["Fighting"],

	description: { ja: "うしろあしで たつようになり のうが おおきくなった。ドリルの ツノで いわを くりぬき トンネルを ほる。" },
	stage: "Stage1",
	evolveFrom: { ja: "サイホーン" },
	level: 43,

	attacks: [
		{
			name: { ja: "つきこわす" },
			damage: "30+",
			cost: ["Fighting", "Colorless"],
			effect: { ja: "場に「スタジアム」があるなら、20ダメージを追加し、その「スタジアム」をトラッシュ。" },
		},
		{
			name: { ja: "げきとつ" },
			damage: 60,
			cost: ["Fighting", "Fighting", "Colorless"],
			effect: { ja: "自分にも10ダメージ。その後、相手を相手のベンチポケモンと入れ替える。入れ替えるベンチポケモンは相手プレイヤーが選ぶ。" },
		},
	],

	weaknesses: [{ type: "Water", value: "+20" }],
	resistances: [{ type: "Lightning", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
		},
		{ type: "normal" },
	],
	rarity: "Uncommon",
	dexId: [112],
}

export default card

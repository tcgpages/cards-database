import { Card } from "../../../interfaces"
import Set from "../DP1b"

const card: Card = {
	set: Set,
	name: { ja: "ゴウカザル" },
	illustrator: "Nakaoka",
	category: "Pokemon",
	hp: 100,
	types: ["Fire"],

	description: { ja: "りょうて りょうあしを つかった とくしゅな かくとうわざを つかう。ほのおは いっしょう きえない。" },
	stage: "Stage2",
	evolveFrom: { ja: "モウカザル" },
	level: 40,

	attacks: [
		{
			name: { ja: "りゅうせいパンチ" },
			damage: "30×",
			cost: ["Colorless"],
			effect: { ja: "ウラが出るまでコインを投げ続け、オモテ×30ダメージ。" },
		},
		{
			name: { ja: "フレアドライブ" },
			damage: 90,
			cost: ["Fire", "Fire"],
			effect: { ja: "自分の炎エネルギーをすべてトラッシュ。" },
		},
	],

	weaknesses: [{ type: "Water", value: "+30" }],
	resistances: [],

	retreat: 0,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
		},
		{ type: "holo" },
	],
	rarity: "Holo Rare",
	dexId: [392],
}

export default card

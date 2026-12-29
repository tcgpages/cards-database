import { Card } from "../../../interfaces"
import Set from "../DP3"

const card: Card = {
	set: Set,
	name: { ja: "トリトドン にしのうみ" },
	illustrator: "Kazuyuki Kano",
	category: "Pokemon",
	hp: 100,
	types: ["Fighting"],

	description: { ja: "ホネがなく グニャグニャの からだ。 からだの いちぶが ちぎれても すぐに さいせいされて もとどおり。" },
	stage: "Stage1",
	evolveFrom: { ja: "カラナクシ にしのうみ" },
	level: 44,

	attacks: [
		{
			name: { ja: "いかりのだくりゅう" },
			damage: "20+",
			cost: ["Fighting", "Colorless"],
			effect: { ja: "自分のダメージカウンター×10ダメージを追加。その後、自分のダメージカウンターを2個とる。" },
		},
		{
			name: { ja: "あらなみ" },
			damage: 80,
			cost: ["Fighting", "Colorless", "Colorless", "Colorless"],
			effect: { ja: "おたがいのベンチポケモン全員に、ダメージカウンターを、それぞれ1個ずつのせる。" },
		},
	],

	weaknesses: [{ type: "Grass", value: "+30" }],
	resistances: [{ type: "Lightning", value: "-20" }],

	retreat: 4,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698859,
				tcgplayer: 605917,
			},
		},
		{
			type: "holo",
			thirdParty: {
				cardmarket: 698859,
				tcgplayer: 605917,
			},
		},
	],
	rarity: "Holo Rare",
	dexId: [423],
}

export default card

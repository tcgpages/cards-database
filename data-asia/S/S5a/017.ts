import { Card } from "../../../interfaces"
import Set from "../S5a"

const card: Card = {
	set: Set,

	name: {
		ja: "ジメレオン",
		'zh-tw': "變澀蜥",
		th: "จิเมเลียน"
	},

	illustrator: "Mitsuhiro Arita",
	category: "Pokemon",
	hp: 90,
	types: ["Water"],

	description: {
		ja: "頭が よく 面倒くさがり。 縄張りに 敵が 近づかないよう そこかしこに 罠を 仕掛けている。",
		'zh-tw': "頭腦聰明但是很怕麻煩。為了不讓敵人接近自己的地盤，在各個地方都設下了陷阱。",
		th: "ฉลาดแต่ขี้เกียจ จะวางกับดักไว้ตรงโน้นตรงนี้เพื่อไม่ให้ศัตรูเข้าใกล้อาณาเขตของตน"
	},

	stage: "Stage1",

	attacks: [{
		name: {
			ja: "とびはねる",
			'zh-tw': "彈跳",
			th: "เด้งกลับ"
		},

		effect: {
			ja: "このポケモンをベンチポケモンと入れ替える。",
			'zh-tw': "將這隻寶可夢與備戰寶可夢互換。",
			th: "สลับโปเกมอนนี้กับโปเกมอนบนเบนช์"
		},

		damage: 40,
		cost: ["Colorless", "Colorless"]
	}],

	weaknesses: [{
		type: "Lightning",
		value: "×2"
	}],

	retreat: 1,
	regulationMark: "E",
	evolveFrom: { ja: "メッソン" },
	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 570382 },
			languages: ["ja"],
		},
	],
	rarity: "Uncommon",
	dexId: [817]
}

export default card